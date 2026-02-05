import json
import re
import argparse
import sys

def clean_and_convert(input_file, output_file, min_length=4):
    """
    Reads a text file containing words, cleans them, and outputs a JSON list.
    """
    unique_words = set()
    
    print(f"Reading from {input_file}...")
    try:
        with open(input_file, 'r', encoding='utf-8') as f:
            for line in f:
                # Remove whitespace
                line = line.strip()
                
                # Split logic if the file has multiple words per line or just one
                # Assuming standard wordlist (one per line) or text text
                words = re.split(r'\s+', line)

                for word in words:
                    # Clean the word: keep only alphanumeric chars
                    # For password phrases, we might want to keep it simple (a-z)
                    clean_word = re.sub(r'[^a-zA-Z]', '', word)
                    
                    if len(clean_word) >= min_length:
                        unique_words.add(clean_word.lower())

    except FileNotFoundError:
        print(f"Error: File {input_file} not found.")
        sys.exit(1)
    except Exception as e:
        print(f"Error reading file: {e}")
        sys.exit(1)

    sorted_words = sorted(list(unique_words))
    
    print(f"Processed {len(sorted_words)} unique words.")
    
    if len(sorted_words) < 100:
        print("Warning: Word list is very short. Ensure input file is correct.")

    print(f"Writing to {output_file}...")
    try:
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(sorted_words, f)
        print("Success!")
    except Exception as e:
        print(f"Error writing output file: {e}")
        sys.exit(1)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Convert a dictionary text file to a minified JSON array.")
    parser.add_argument("input", help="Path to input text file (one word per line preferred).")
    parser.add_argument("output", help="Path to output JSON file.")
    parser.add_argument("--min", type=int, default=4, help="Minimum word length (default: 4).")
    
    args = parser.parse_args()
    
    clean_and_convert(args.input, args.output, args.min)
